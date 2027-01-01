// About the designer: shown in the Services and Expertise parts of the homepage.

import { getPackage, revisionsText } from './packages.js';

const logo = getPackage('logo-design');

// package: the package on the pricing page that the card leads to
export const services = [
  { number: '01', name: 'Logo Design', package: 'logo-design', description: `Professional logo design with 3 original concepts, ${revisionsText(logo)}, and all file formats — PNG, SVG, AI, PDF with transparent background. Delivered in ${logo.delivery}.` },
  { number: '02', name: 'Brand Identity', package: 'full-branding', description: 'Complete brand identity design including logo, color palette, typography, business card, letterhead, and brand guidelines. Build a cohesive professional brand from scratch.' },
  { number: '03', name: 'Social Media Design', package: 'promotion-poster', description: 'Custom social media graphics, posts, stories, and cover images designed to build brand consistency and grow your audience on Instagram, Facebook, and LinkedIn.' },
  { number: '04', name: 'Menu & Print Design', package: 'menu-design', description: 'Restaurant menus in Urdu and English, promotional posters, flyers, banners, and standees crafted with bold typography and strategic layout. Print-ready files for both digital and physical use.' },
];

export const skills = [
  { name: 'Adobe Photoshop', value: 100 },
  { name: 'Adobe Illustrator', value: 100 },
  { name: 'Figma', value: 100 },
  { name: 'Adobe InDesign', value: 100 },
  { name: 'Canva', value: 100 },
  { name: 'Print Design', value: 100 },
  { name: 'Presentation Design', value: 100 }
];

export const languages = [
  { name: 'English', score: 10 },
  { name: 'Urdu', score: 8 },
  { name: 'Hindi', score: 4 }
];

export const experience = [
  { period: 'Oct 2025 – March 2026', company: 'Mentisera (Remote)', role: 'Graphic Designer', desc: 'Directing digital transformation efforts to modernize school systems through technology-enabled visual solutions.' },
  { period: 'May 2025 – Aug 2025', company: 'iae GLOBAL Pakistan', role: 'Junior Graphic Designer', desc: 'Developed high-stakes proposal materials and marketing collateral, ensuring alignment with global brand standards.' },
  { period: 'Sept 2024 – Dec 2024', company: 'Hadi E-Learning', role: 'Junior Graphic Designer', desc: 'Created motion graphics and digital illustrations for e-learning platforms, improving student engagement.' }
];

export const certifications = [
  { name: 'AI Fluency: Framework & Foundations', issuer: 'Anthropic', date: '2026' },
  { name: 'Foundations of User Experience (UX) Design', issuer: 'Google (via Coursera)', date: 'January 26, 2026' },
  { name: 'Gemini Certified Student', issuer: 'Google for Education', date: 'December 4, 2025' },
  { name: 'Figma Design Basics and Features', issuer: 'Alison (CPD Certified)', date: 'November 5, 2024' },
  { name: 'Graphic Designing Mastery', issuer: 'Hadi E-Learning System', date: 'September 4, 2024' },
  { name: 'Learn Adobe Illustrator & Adobe Photoshop Course From Scratch', issuer: 'Eduonix Learning Solutions', date: 'September 1, 2024' },
];
