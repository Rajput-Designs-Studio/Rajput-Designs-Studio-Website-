import React, { useEffect, useRef } from 'react';

// A window that covers the page. Escape closes it, and the browser gives the focus back to where it was.
// children is a function that receives close(). onStep(-1 or 1) is called for the left and right arrow keys.
const Modal = ({ label, className, onClose, onStep, children }) => {
  const dialog = useRef(null);
  const close = () => dialog.current.close();

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (!onStep) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') onStep(-1);
      if (e.key === 'ArrowRight') onStep(1);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onStep]);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-label={label}
      className={`site-modal overscroll-contain fixed inset-0 m-0 w-screen max-w-none max-h-none p-0 open:flex ${className}`}
      style={{ height: '100dvh' }}
    >
      {children(close)}
    </dialog>
  );
};

export default Modal;
