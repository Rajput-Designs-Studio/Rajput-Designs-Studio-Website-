import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

// Only the page's script can send a form, so the button waits until that script runs.
const SubmitButton = ({ sending, sendingText, children }) => {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    <button
      type="submit"
      disabled={!ready || sending}
      className={`w-full py-4 px-6 rounded-xl font-bold uppercase tracking-wider bg-[#2874C0] text-white hover:bg-[#185FA5] transition-all duration-300 flex items-center justify-center gap-2 text-base ${sending ? 'opacity-60' : ''}`}
    >
      {sending ? <><Loader2 className="w-5 h-5 animate-spin" /> {sendingText}</> : children}
    </button>
  );
};

export default SubmitButton;
