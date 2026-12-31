import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import Logo from '@/components/Logo.jsx';
import Modal from '@/components/Modal.jsx';

const links = [
  { label: 'About', to: '/#about' },
  { label: 'Services', to: '/#services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/#contact' },
];
const projectsLink = { label: 'Projects', to: '/portfolio-gallery' };

const pill = 'font-bold uppercase tracking-wider text-xs md:text-sm px-4 py-2 rounded-full border-2 border-[#042C53] text-[#042C53] hover:bg-[#042C53] hover:text-white transition-all duration-300';

// Full-screen menu for phones
const PhoneMenu = ({ onClose }) => (
  <Modal label="Menu" onClose={onClose} className="md:hidden flex-col items-center justify-center gap-6 bg-[#042C53] text-white">
    {(close) => (
      <>
        <button
          type="button"
          onClick={close}
          className="absolute top-5 right-5 w-11 h-11 rounded-full border border-[#85B7EB] text-[#85B7EB] flex items-center justify-center hover:bg-[#2874C0] hover:text-white transition-all"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
        <Logo onDark className="w-28 h-16 object-contain mb-4" />
        <nav aria-label="Menu" className="flex flex-col items-center gap-6">
          {[...links.slice(0, 3), projectsLink, links[3]].map(({ label, to }) => (
            <Link key={to} to={to} onClick={close} className="text-2xl font-black uppercase tracking-widest text-white hover:text-[#85B7EB] transition-colors duration-200">
              {label}
            </Link>
          ))}
        </nav>
      </>
    )}
  </Modal>
);

const HomeHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#E6F1FB] border-b-2 border-[#B5D4F4]" style={{ boxShadow: '0 2px 16px rgba(4,44,83,0.10)' }}>
      <div className="flex items-center justify-between px-5 py-3 max-w-7xl mx-auto w-full">
        <Logo className="w-24 h-14 sm:w-28 sm:h-16 object-contain" />

        <nav aria-label="Main" className="hidden md:flex items-center gap-5 md:gap-6">
          {links.map(({ label, to }) => (
            <Link key={to} to={to} className={pill}>{label}</Link>
          ))}
          <Link to={projectsLink.to} className={`${pill} flex items-center gap-1`}>
            {projectsLink.label} <ArrowRight className="w-4 h-4" />
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="md:hidden w-11 h-11 rounded-full border-2 border-[#042C53] text-[#042C53] flex items-center justify-center hover:bg-[#042C53] hover:text-white transition-all"
          aria-label="Open menu"
          aria-haspopup="dialog"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {menuOpen && <PhoneMenu onClose={() => setMenuOpen(false)} />}
    </header>
  );
};

export default HomeHeader;
