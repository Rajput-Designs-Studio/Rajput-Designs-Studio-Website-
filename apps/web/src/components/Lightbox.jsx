import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import Modal from './Modal.jsx';
import SiteImage from './SiteImage.jsx';

const ZOOM = 2.5; // how many times bigger a picture gets
const SWIPE_PX = 60; // a shorter movement of the finger is not a swipe
const FULL_VIEW = '(min-width: 640px) 90vw, 100vw';

const roundButton = 'flex-shrink-0 w-11 h-11 rounded-full text-white flex items-center justify-center transition-colors';
const barButton = `${roundButton} bg-white/15 hover:bg-white/30`;
// On a phone the arrows lie on the picture, so they are dark there
const arrowButton = `${roundButton} absolute z-10 top-1/2 -translate-y-1/2 bg-[#020f1f]/70 sm:bg-white/15 sm:hover:bg-white/30`;

// Shows a picture large. A tap or click on it zooms in and out again. A swipe sideways, the arrows, the small pictures
// and the arrow keys show another one. A swipe up or down, Escape, the X or a click beside the picture closes it.
const Lightbox = ({ images, index, name, onChange, onClose }) => {
  const stage = useRef(null);
  const activeThumb = useRef(null);
  const finger = useRef(null); // where the finger touched the screen
  const [zoom, setZoom] = useState(null); // { width, x, y }: the new width, and the spot to look at (0 to 1)
  const count = images.length;
  const picture = () => stage.current.querySelector('img');

  const show = (next) => {
    setZoom(null);
    onChange((next + count) % count);
  };

  const toggleZoom = (clientX, clientY) => {
    const box = picture().getBoundingClientRect();
    if (zoom || !picture().naturalWidth) setZoom(null);
    else setZoom({ width: box.width * ZOOM, x: (clientX - box.left) / box.width, y: (clientY - box.top) / box.height });
  };
  const toggleZoomInTheMiddle = () => {
    const box = picture().getBoundingClientRect();
    toggleZoom(box.left + box.width / 2, box.top + box.height / 2);
  };

  // After zooming in, the spot that was tapped is in the middle
  useLayoutEffect(() => {
    if (!zoom) return;
    const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = picture();
    stage.current.scrollTo({
      left: offsetLeft + offsetWidth * zoom.x - stage.current.clientWidth / 2,
      top: offsetTop + offsetHeight * zoom.y - stage.current.clientHeight / 2,
      behavior: 'instant',
    });
  }, [zoom]);

  useEffect(() => {
    activeThumb.current?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [index]);

  // One finger swipes. While the picture is zoomed in, or with two fingers, the browser moves and zooms it as usual.
  const moved = (touch) => ({ x: touch.clientX - finger.current.x, y: touch.clientY - finger.current.y });
  const letGo = () => {
    finger.current = null;
    picture().style.transform = '';
  };
  const onTouchStart = (e) => {
    const canSwipe = !zoom && e.touches.length === 1 && (window.visualViewport?.scale ?? 1) < 1.05;
    finger.current = canSwipe ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  };
  const onTouchMove = (e) => {
    if (!finger.current) return;
    if (e.touches.length > 1) {
      letGo();
      return;
    }
    const { x, y } = moved(e.touches[0]);
    if (Math.abs(y) > Math.abs(x)) picture().style.transform = `translateY(${y}px)`;
    else if (count > 1) picture().style.transform = `translateX(${x}px)`;
  };
  const onTouchEnd = (e, close) => {
    if (!finger.current) return;
    const { x, y } = moved(e.changedTouches[0]);
    letGo();
    if (Math.abs(y) > Math.abs(x)) {
      if (Math.abs(y) > SWIPE_PX) close();
    } else if (count > 1 && Math.abs(x) > SWIPE_PX) show(index - Math.sign(x));
  };

  // The pictures before and after this one are loaded in advance, so a swipe shows them at once
  const neighbours = [...new Set([index + 1, index - 1].map((i) => images[(i + count) % count]))].filter((src) => src !== images[index]);
  const hint = count > 1 ? 'Tap to zoom, swipe for more' : 'Tap to zoom';

  return (
    <Modal
      label={`${name}, large view`}
      onClose={onClose}
      onStep={count > 1 ? (step) => show(index + step) : undefined}
      className="flex-col bg-[#020f1f] text-white"
    >
      {(close) => (
        <>
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <p className="text-sm font-medium whitespace-nowrap" aria-live="polite">
              {count > 1 && `${index + 1} / ${count}`}
            </p>
            <p className="hidden [@media(hover:none)]:block text-xs text-center text-white/80">{zoom ? 'Tap again to see all of it' : hint}</p>
            <div className="flex gap-2">
              <button type="button" onClick={toggleZoomInTheMiddle} aria-label={zoom ? 'Zoom out' : 'Zoom in'} className={barButton}>
                {zoom ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
              </button>
              <button type="button" onClick={close} aria-label="Close" className={barButton}>
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative flex-1 min-h-0">
            <div
              ref={stage}
              tabIndex={zoom ? 0 : undefined}
              onClick={(e) => (e.target === e.currentTarget ? close() : toggleZoom(e.clientX, e.clientY))}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={(e) => onTouchEnd(e, close)}
              onTouchCancel={letGo}
              className={`absolute inset-0 flex px-2 pb-4 sm:px-20 ${zoom ? 'overflow-auto overscroll-contain' : 'touch-pinch-zoom'}`}
            >
              <SiteImage
                key={images[index]}
                src={images[index]}
                alt={count > 1 ? `${name}, picture ${index + 1} of ${count}` : name}
                sizes={zoom ? `${Math.round(zoom.width)}px` : FULL_VIEW}
                draggable={false}
                className={`m-auto flex-none h-auto ${zoom ? 'max-w-none cursor-zoom-out' : 'w-auto max-w-full max-h-full rounded-lg cursor-zoom-in'}`}
                style={zoom ? { width: zoom.width } : undefined}
              />
            </div>
            {neighbours.map((src) => (
              <SiteImage key={src} src={src} alt="" sizes={FULL_VIEW} fetchpriority="low" className="hidden" />
            ))}
            {count > 1 && !zoom && (
              <>
                <button type="button" onClick={() => show(index - 1)} aria-label="Previous picture" className={`${arrowButton} left-2 sm:left-4`}>
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button type="button" onClick={() => show(index + 1)} aria-label="Next picture" className={`${arrowButton} right-2 sm:right-4`}>
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {count > 1 && (
            <ul className="flex gap-2 overflow-x-auto px-4 pb-4 sm:mx-auto max-w-full">
              {images.map((src, i) => (
                <li key={src} ref={i === index ? activeThumb : null} className="flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => show(i)}
                    aria-label={`Show picture ${i + 1}`}
                    aria-current={i === index}
                    className={`block w-16 h-12 rounded-md overflow-hidden border-2 ${i === index ? 'border-white' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <SiteImage src={src} alt="" sizes="64px" loading="lazy" className="w-full h-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </Modal>
  );
};

export default Lightbox;
