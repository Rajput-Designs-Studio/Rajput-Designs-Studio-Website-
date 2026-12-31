import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Modal from './Modal.jsx';
import SiteImage from './SiteImage.jsx';

const roundButton = 'flex-shrink-0 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors';

// Shows a picture large. The buttons, small pictures and arrow keys move on; Escape, the X or a click beside
// the picture closes it.
const Lightbox = ({ images, index, name, onChange, onClose }) => {
  const activeThumb = useRef(null);
  const count = images.length;
  const move = (step) => onChange((index + step + count) % count);

  useEffect(() => {
    activeThumb.current?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [index]);

  return (
    <Modal label={`${name}, large view`} onClose={onClose} onStep={count > 1 ? move : undefined} className="flex-col bg-[#020f1f] text-white">
      {(close) => (
        <>
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <p className="text-sm font-medium" aria-live="polite">
              {count > 1 && `${index + 1} / ${count}`}
            </p>
            <button type="button" onClick={close} aria-label="Close" className={roundButton}>
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="flex-1 min-h-0 flex items-center justify-center gap-2 sm:gap-4 px-2 sm:px-4 pb-4"
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            {count > 1 && (
              <button type="button" onClick={() => move(-1)} aria-label="Previous picture" className={roundButton}>
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}
            <SiteImage
              key={images[index]}
              src={images[index]}
              alt={count > 1 ? `${name}, picture ${index + 1} of ${count}` : name}
              sizes="90vw"
              className="min-w-0 max-w-full max-h-full w-auto h-auto object-contain rounded-lg"
            />
            {count > 1 && (
              <button type="button" onClick={() => move(1)} aria-label="Next picture" className={roundButton}>
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {count > 1 && (
            <ul className="flex gap-2 overflow-x-auto px-4 pb-4 sm:mx-auto max-w-full">
              {images.map((src, i) => (
                <li key={src} ref={i === index ? activeThumb : null} className="flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => onChange(i)}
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
