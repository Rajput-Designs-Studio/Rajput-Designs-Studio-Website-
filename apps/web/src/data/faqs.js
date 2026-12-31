// Questions and answers for the homepage and the pricing page.
// Prices, delivery times and revision counts come from packages.js, so they can never disagree with the packages.

import { getPackage, priceOf, revisionsText, lowestPrice, highestPrice, pricesInWords, deliveryInWords, revisionsInWords } from './packages.js';
import { EMAIL, PHONE } from './site.js';

const filesAnswer = 'Every package includes the source files. The other formats depend on the package: a logo comes as PNG, SVG, PDF and AI, a menu as a print-ready PDF, and banners as PNG. Website designs are delivered as Figma or PSD files.';

export const homeFaqs = [
  {
    question: 'How much does a logo design cost?',
    answer: `The Logo Design Package costs ${priceOf('logo-design')}. It includes 3 original concepts, ${revisionsText(getPackage('logo-design'))}, and all file formats — PNG, SVG, PDF, AI — with a transparent background.`,
  },
  {
    question: 'How long does graphic design take?',
    answer: `It depends on the package. ${deliveryInWords}`,
  },
  {
    question: 'What graphic design services do you offer?',
    answer: 'Services include logo design, full brand identity, social media graphics, restaurant menu design, promotion posters, banner design, website UI design, and complete branding packages.',
  },
  {
    question: 'Do you offer affordable graphic design packages?',
    answer: `Yes. Packages start at ${lowestPrice} and go up to ${highestPrice}, with no hidden fees. ${pricesInWords}`,
  },
  {
    question: 'Can I hire a graphic designer online?',
    answer: `Yes. Muhammad Ismail at Rajput Designs Studio works with clients worldwide from Jhelum and Islamabad, Pakistan. Contact via email at ${EMAIL} or WhatsApp at ${PHONE}.`,
  },
  {
    question: 'Why hire a professional designer instead of using Canva or Fiverr?',
    answer: 'A professional designer creates original, custom designs tailored to your brand — not templates anyone else can use. You get unique concepts, full source files, brand consistency, and a designer who understands your business goals.',
  },
  {
    question: 'What file formats do you deliver?',
    answer: `${filesAnswer} You own your designs and can edit them in the future.`,
  },
  {
    question: 'Do you offer unlimited revisions?',
    answer: `It depends on the package. Revisions included — ${revisionsInWords}`,
  },
  {
    question: 'What is included in a brand identity design package?',
    answer: `The Full Branding Package (${priceOf('full-branding')}) includes a logo with 3 concepts, business card, letterhead and envelope, social media profile kit, a brand style guide with colors and fonts, and all source files — everything to build a consistent professional brand from scratch.`,
  },
  {
    question: 'Do you work with international clients?',
    answer: 'Yes. Muhammad Ismail at Rajput Designs Studio accepts clients worldwide. Based in Jhelum and Islamabad, Pakistan, all work is delivered remotely via email and WhatsApp.',
  },
  {
    question: 'Who is the designer behind Rajput Designs Studio?',
    answer: 'Muhammad Ismail — a certified freelance graphic designer based in Jhelum and Islamabad, Pakistan, with 1+ year of professional experience and certifications from Google, Anthropic, Alison, and Eduonix.',
  },
];

export const pricingFaqs = [
  {
    question: 'What is your typical turnaround time?',
    answer: `It depends on the package. ${deliveryInWords} For larger projects, we agree on a clear timeline with you before we start.`,
  },
  {
    question: 'How do revisions work?',
    answer: `A revision is one complete list of feedback from you, which we then apply to the designs. Revisions included — ${revisionsInWords} Additional revisions beyond the package scope are billed at our hourly rate.`,
  },
  {
    question: 'Do you offer refunds?',
    answer: "We require a 50% non-refundable deposit to begin work. If you choose to cancel the project before completion, you won't be billed for the remaining 50%, but the initial deposit covers the time and resources already invested.",
  },
  {
    question: 'What files will I receive at the end?',
    answer: filesAnswer,
  },
  {
    question: 'Can I upgrade my package later?',
    answer: 'Absolutely! If you start with a smaller package and realize you need more assets, we can easily upgrade your project scope and adjust the pricing accordingly.',
  },
];
