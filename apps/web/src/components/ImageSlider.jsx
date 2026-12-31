import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageIcon, Pause, Play, ZoomIn } from 'lucide-react';
import Lightbox from './Lightbox.jsx';
import SiteImage from './SiteImage.jsx';
import { reducedMotion } from '@/lib/reducedMotion.js';

const MAX_DOTS = 8; // with more pictures than this, a counter replaces the dots
const AUTOPLAY_MS = 3000;
const DRAG_PX = 40;

const roundButton = 'absolute z-10 flex items-center justify-center rounded-full bg-white/90 text-[#042C53] shadow-md hover:bg-white transition-opacity [@media(hover:hover)]:opacity-0 group-hover/slider:opacity-100 focus-visible:opacity-100';

const Slides = ({ images, name, sizes, maxHeight, eager, autoplayButton, className }) => {
  const track = useRef(null);
  const settle = useRef(null);
  const dragStart = useRef(null);
  const [current, setCurrent] = useState(0);
  const [used, setUsed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [enlarged, setEnlarged] = useState(null);
  const count = images.length;

  // Only the visible picture is downloaded until somebody uses the slider; then the ones beside it follow.
  const isNeeded = (i) => i === current || (used && [1, count - 1].includes(Math.abs(i - current)));

  const show = (index) => {
    const next = (index + count) % count;
    const jump = Math.abs(next - current) > 1 || reducedMotion();
    setUsed(true);
    setCurrent(next);
    track.current.scrollTo({ left: track.current.children[next].offsetLeft, behavior: jump ? 'instant' : 'smooth' });
  };
  const goTo = (index) => {
    setPlaying(false);
    show(index);
  };

  // After a swipe, take over the picture it stopped at
  const onScroll = () => {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      if (track.current) setCurrent(Math.round(track.current.scrollLeft / track.current.clientWidth));
    }, 100);
  };

  const onKeyDown = (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step || count < 2) return;
    e.preventDefault();
    goTo(current + step);
  };

  // Dragging with the mouse moves one picture on; a plain click enlarges the picture
  const onClick = (e) => {
    const moved = e.detail && dragStart.current !== null ? e.clientX - dragStart.current : 0;
    dragStart.current = null;
    if (count > 1 && Math.abs(moved) > DRAG_PX) goTo(current - Math.sign(moved));
    else setEnlarged(current);
  };

  useEffect(() => {
    // The focus moves along, so Enter always enlarges the picture you see
    if (track.current.contains(document.activeElement)) {
      track.current.children[current].querySelector('button')?.focus({ preventScroll: true });
    }
    if (!playing) return undefined;
    const timer = setTimeout(() => show(current + 1), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [current, playing]);

  return (
    <>
      <div
        role="group"
        aria-label={`Pictures: ${name}`}
        className={`group/slider relative overflow-hidden ${className}`}
        onKeyDown={onKeyDown}
        onPointerEnter={() => setUsed(true)}
        onFocus={() => setUsed(true)}
      >
        <div
          ref={track}
          onScroll={onScroll}
          className="relative flex h-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <div key={src} className="flex-[0_0_100%] h-full snap-start snap-always">
              {isNeeded(i) && (
                <button
                  type="button"
                  tabIndex={i === current ? 0 : -1}
                  onPointerDown={(e) => {
                    dragStart.current = e.pointerType === 'mouse' ? e.clientX : null;
                  }}
                  onClick={onClick}
                  aria-label={count > 1 ? `Enlarge ${name}, picture ${i + 1} of ${count}` : `Enlarge ${name}`}
                  className="block w-full h-full cursor-zoom-in focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
                >
                  <SiteImage
                    src={src}
                    alt={count > 1 ? `${name}, picture ${i + 1} of ${count}` : name}
                    sizes={sizes}
                    maxHeight={maxHeight}
                    loading={eager ? 'eager' : 'lazy'}
                    {...(eager && { fetchpriority: 'high' })} // React 18 only knows the lowercase name
                    draggable={false}
                    className="w-full h-full object-contain"
                  />
                </button>
              )}
            </div>
          ))}
        </div>

        <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/slider:opacity-100 transition-opacity pointer-events-none" aria-hidden="true">
          <span className="rounded-full bg-white/80 p-3 text-[#042C53]">
            <ZoomIn className="w-6 h-6" />
          </span>
        </span>

        {count > 1 && (
          <>
            {autoplayButton && (
              <button
                type="button"
                onClick={() => setPlaying(!playing)}
                aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                className={`${roundButton} top-3 left-3 w-9 h-9`}
              >
                {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
            )}
            <button type="button" onClick={() => goTo(current - 1)} aria-label="Previous picture" className={`${roundButton} left-3 top-1/2 -translate-y-1/2 w-11 h-11`}>
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button type="button" onClick={() => goTo(current + 1)} aria-label="Next picture" className={`${roundButton} right-3 top-1/2 -translate-y-1/2 w-11 h-11`}>
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="absolute z-10 bottom-2 left-1/2 -translate-x-1/2 flex rounded-full bg-[#031e3d]/80 px-1 text-xs font-medium text-white">
              {count > MAX_DOTS ? (
                <span className="px-2 py-1">{`${current + 1} / ${count}`}</span>
              ) : (
                images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show picture ${i + 1}`}
                    aria-current={i === current}
                    className="group/dot w-6 h-6 flex items-center justify-center"
                  >
                    <span className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-4 bg-white' : 'w-2 bg-white/60 group-hover/dot:bg-white'}`} />
                  </button>
                ))
              )}
            </div>
          </>
        )}
      </div>

      {enlarged !== null && (
        <Lightbox images={images} index={enlarged} name={name} onChange={setEnlarged} onClose={() => setEnlarged(null)} />
      )}
    </>
  );
};

// The pictures of one project, one at a time. Swipe, drag, use the arrows, the dots or the arrow keys to move;
// a click shows the picture large. sizes and maxHeight say how much room the picture has (see SiteImage).
const ImageSlider = ({ images, name, sizes, maxHeight, eager = false, autoplayButton = false, className = '' }) =>
  images.length > 0 ? (
    <Slides images={images} name={name} sizes={sizes} maxHeight={maxHeight} eager={eager} autoplayButton={autoplayButton} className={className} />
  ) : (
    <div className={`flex flex-col items-center justify-center gap-2 text-white/80 ${className}`}>
      <ImageIcon className="w-8 h-8" aria-hidden="true" />
      <p className="text-sm font-medium">Pictures coming soon</p>
    </div>
  );

export default ImageSlider;
