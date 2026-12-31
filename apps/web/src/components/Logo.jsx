import React from 'react';
import { SITE_NAME } from '@/data/site.js';

// White logo for dark backgrounds, navy logo for light ones.
const Logo = ({ onDark = false, className = 'h-10 sm:h-12 w-auto' }) => (
  <img src={onDark ? '/images/logo-white.webp' : '/images/logo-navy.webp'} alt={SITE_NAME} width="288" height="166" className={className} />
);

export default Logo;
