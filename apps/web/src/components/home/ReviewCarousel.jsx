import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, Star, X } from 'lucide-react';
import Modal from '@/components/Modal.jsx';
import { CARD_W, GAP, PAUSE_MS, SLIDE_MS } from '@/config/carousel.js';
import { averageRating, reviews } from '@/data/reviews.js';
import { reducedMotion } from '@/lib/reducedMotion.js';

const WRITE_REVIEW_URL = 'https://share.google/m7CXc2AQYJc3Fa3ds';

const roundButton = 'flex-shrink-0 w-11 h-11 rounded-full bg-white border-2 border-[hsl(var(--primary))] text-[#2874C0] hover:bg-[#2874C0] hover:text-white flex items-center justify-center shadow-sm transition-colors';

export const Stars = ({ rating, size }) => (
  <span role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-0.5">
    {Array.from({ length: rating }, (_, i) => (
      <Star key={i} size={size} className="fill-[#F59E0B] text-[#F59E0B]" />
    ))}
  </span>
);

export const Avatar = ({ review, className }) =>
  review.photo ? (
    <img src={review.photo} alt="" width="160" height="160" loading="lazy" className={`flex-shrink-0 rounded-full object-cover ${className}`} />
  ) : (
    <span aria-hidden="true" className={`flex-shrink-0 rounded-full flex items-center justify-center font-semibold ${className}`} style={{ background: review.color, color: review.textColor }}>
      {review.initials}
    </span>
  );

const GoogleDots = ({ className }) => (
  <span aria-hidden="true" className={`flex-shrink-0 ${className}`}>
    {['#4285F4', '#EA4335', '#FBBC05', '#34A853'].map((color) => (
      <span key={color} className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
    ))}
  </span>
);

const GoogleLogo = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

const AccentLine = () => <span className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#378ADD] to-[#185FA5]" />;

const FullReview = ({ index, onChange, onClose }) => {
  const review = reviews[index];
  const move = (step) => onChange((index + step + reviews.length) % reviews.length);

  return (
    <Modal label={`Review by ${review.author}`} onClose={onClose} onStep={move} className="bg-[#042C53]/80">
      {(close) => (
        <div
          className="w-full h-full flex items-center justify-center gap-3 p-3 sm:p-6"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <button type="button" onClick={() => move(-1)} aria-label="Previous review" className={`${roundButton} hidden sm:flex`}>
            <ArrowLeft className="w-5 h-5" />
          </button>

          <article className="relative overflow-y-auto max-h-full w-full max-w-[560px] rounded-3xl bg-white p-5 sm:p-10 text-[#1E293B] shadow-2xl">
            <AccentLine />
            <div className="flex items-center justify-between mb-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6472]">Review {index + 1} of {reviews.length}</p>
              <button type="button" onClick={close} aria-label="Close" className="w-9 h-9 rounded-full bg-[#F1F5F9] text-[#4B5563] hover:bg-[#E6F1FB] flex items-center justify-center transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <Stars rating={review.rating} size={20} />
            <p className="mt-5 mb-7 text-base sm:text-[1.05rem] leading-relaxed">{review.text}</p>
            <div className="flex items-center gap-3.5 border-t border-[#E8EEF5] pt-5">
              <Avatar review={review} className="w-[52px] h-[52px] text-[17px]" />
              <div className="flex-1">
                <p className="font-bold text-[15px] text-[#042C53]">{review.author}</p>
                <p className="text-[13px] text-[#185FA5]">{review.role}</p>
              </div>
              <div className="flex flex-col items-center gap-1">
                <GoogleDots className="grid grid-cols-2 gap-1" />
                <span className="text-[10px] text-[#5B6472]">Google</span>
              </div>
            </div>
            <div className="flex sm:hidden justify-center gap-3 mt-6">
              <button type="button" onClick={() => move(-1)} aria-label="Previous review" className={roundButton}>
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Next review" className={roundButton}>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <p className="hidden sm:block text-center text-xs text-[#5B6472] mt-6">Use the ← → arrow keys to move · Esc to close</p>
          </article>

          <button type="button" onClick={() => move(1)} aria-label="Next review" className={`${roundButton} hidden sm:flex`}>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </Modal>
  );
};

const ReviewCard = ({ review, onOpen, isCopy }) => (
  <li
    aria-hidden={isCopy || undefined}
    style={{ width: `min(${CARD_W}px, 82vw)` }}
    className="relative snap-start flex-shrink-0 overflow-hidden rounded-2xl border border-[#E8EEF5] bg-[#F8FAFB] p-[1.4rem] flex flex-col hover:border-[hsl(var(--primary))] hover:shadow-lg transition-all"
  >
    <AccentLine />
    <div className="flex items-center gap-3 mb-4">
      <Avatar review={review} className="w-11 h-11 text-[15px]" />
      <p className="flex-1 min-w-0 font-semibold text-sm text-[#042C53]">{review.author}</p>
      <GoogleDots className="flex gap-0.5" />
    </div>
    <Stars rating={review.rating} size={13} />
    <p className="mt-3 text-[13.5px] leading-relaxed text-[#4B5563] line-clamp-4">{review.text}</p>
    <div className="mt-auto pt-4 flex items-center justify-between gap-2">
      <span className="text-[11px] font-semibold text-[#185FA5] bg-[#E6F1FB] px-2.5 py-1 rounded-full">{review.role}</span>
      <button
        type="button"
        tabIndex={isCopy ? -1 : undefined}
        onClick={onOpen}
        aria-label={`Read full review by ${review.author}`}
        className="py-1 text-xs font-semibold text-[#185FA5] hover:underline after:absolute after:inset-0"
      >
        Read full review
      </button>
    </div>
  </li>
);

// Google reviews that move on by themselves until the visitor takes over or presses pause.
const ReviewCarousel = () => {
  const track = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(null);

  // The list is shown twice in a row, so it can always move on: near the end it jumps back by one full list,
  // which looks exactly the same.
  const move = (step) => {
    const list = track.current;
    const cardWidth = list.children[1].offsetLeft - list.children[0].offsetLeft;
    const listWidth = cardWidth * reviews.length;
    if (step > 0 && list.scrollLeft >= listWidth - 1) list.scrollTo({ left: list.scrollLeft - listWidth, behavior: 'instant' });
    if (step < 0 && list.scrollLeft < cardWidth - 1) list.scrollTo({ left: list.scrollLeft + listWidth, behavior: 'instant' });
    list.scrollBy({ left: step * cardWidth, behavior: reducedMotion() ? 'instant' : 'smooth' });
  };
  const moveByHand = (step) => {
    setPlaying(false);
    move(step);
  };

  useEffect(() => setPlaying(!reducedMotion()), []);

  useEffect(() => {
    if (!playing || open !== null) return undefined;
    const timer = setInterval(() => {
      const list = track.current;
      const { top, bottom } = list.getBoundingClientRect();
      const onScreen = bottom > 0 && top < window.innerHeight;
      if (onScreen && !list.matches(':hover') && !list.contains(document.activeElement)) move(1);
    }, PAUSE_MS + SLIDE_MS);
    return () => clearInterval(timer);
  }, [playing, open]);

  return (
    <div className="mt-12">
      <div className="flex items-center justify-center gap-3 mb-8">
        <Stars rating={5} size={18} />
        <span className="text-[#042C53] font-bold text-lg">{averageRating}</span>
        <span className="text-[#185FA5] text-sm">· Based on {reviews.length} Google Reviews</span>
      </div>

      <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-3">
        <button type="button" onClick={() => moveByHand(-1)} aria-label="Previous review" className={`${roundButton} order-2 sm:order-none`}>
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="relative order-1 sm:order-none w-full sm:w-auto sm:flex-1 min-w-0">
          <ul
            ref={track}
            onPointerDown={() => setPlaying(false)}
            style={{ gap: GAP }}
            className="relative flex overflow-x-auto snap-x snap-mandatory pt-2 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {[...reviews, ...reviews].map((review, i) => (
              <ReviewCard key={i} review={review} isCopy={i >= reviews.length} onOpen={() => setOpen(i % reviews.length)} />
            ))}
          </ul>
          <span className="hidden sm:block pointer-events-none absolute right-0 inset-y-0 w-12 bg-gradient-to-l from-[#E6F1FB] to-transparent" />
        </div>
        <button type="button" onClick={() => moveByHand(1)} aria-label="Next review" className={`${roundButton} order-4 sm:order-none`}>
          <ArrowRight className="w-5 h-5" />
        </button>
        <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause moving reviews' : 'Play moving reviews'} className={`${roundButton} order-3 sm:order-none`}>
          {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
      </div>

      <div className="mt-10 flex flex-col items-center gap-3">
        <a
          href={WRITE_REVIEW_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full border-2 border-[hsl(var(--primary))] bg-white text-[#185FA5] font-semibold text-sm hover:bg-[#2874C0] hover:text-white transition-colors"
        >
          <GoogleLogo />
          <span aria-hidden="true">✏️</span>
          Write a Review
        </a>
        <p className="text-xs text-[#185FA5]">Your review helps others find us — thank you!</p>
      </div>

      {open !== null && <FullReview index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
};

export default ReviewCarousel;
