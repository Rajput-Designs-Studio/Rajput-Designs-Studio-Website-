import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_NAME } from '@/data/site.js';

const links = [
  { label: 'Projects', to: '/portfolio-gallery' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Menu Design', to: '/restaurant-menu-design' },
  { label: 'Contact', to: '/#contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
];

const SiteFooter = () => (
  <footer className="bg-[#031e3d] px-6 sm:px-10 py-8 text-sm text-white/70">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
      <p>{SITE_NAME} — Jhelum &amp; Islamabad, Pakistan</p>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {links.map(({ label, to }) => (
            <li key={to}>
              <Link to={to} className="inline-block py-1 hover:text-white underline-offset-4 hover:underline transition-colors">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </footer>
);

export default SiteFooter;
