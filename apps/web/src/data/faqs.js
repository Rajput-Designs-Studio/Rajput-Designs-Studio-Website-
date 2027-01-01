// Questions and answers for the homepage, the pricing page and the page about menu design.
// Prices, delivery times and revision counts come from packages.js, so they can never disagree with the packages.

import { getPackage, priceOf, rupeesOf, revisionsText, lowestPrice, highestPrice, pricesInWords, deliveryInWords, revisionsInWords, refundRule } from './packages.js';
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
    answer: 'Services include logo design, full brand identity, social media graphics, restaurant menu design in Urdu and English, promotion posters, banner design, website UI design, and complete branding packages.',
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
    answer: `You pay the full price before we start. ${refundRule} The other half covers the time and resources already invested.`,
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

export const menuFaqs = [
  {
    question: 'Can you design my menu in Urdu?',
    answer: 'Yes. We design menus in Urdu, in English or with both languages. The Urdu menu on this page was made for Nawabi Foods, a family restaurant.',
  },
  {
    question: 'How much does a menu design cost?',
    answer: `The Menu Design Package costs ${priceOf('menu-design')}, about ${rupeesOf('menu-design')}. It covers up to 2 pages, 2 design concepts, ${revisionsText(getPackage('menu-design'))}, a print-ready PDF and the source file.`,
  },
  {
    question: 'How long does it take?',
    answer: `We deliver your menu ${getPackage('menu-design').delivery} after your payment.`,
  },
  {
    question: 'What if my menu has more than 2 pages?',
    answer: 'Send us your dishes or a photo of your old menu on WhatsApp. We tell you the price before you order.',
  },
  {
    question: 'What do you need from me?',
    answer: 'Your dishes with their prices, your logo, and the phone number and address for the menu. If you have an old menu, a clear photo of it is a good start.',
  },
  {
    question: 'Do you also print the menu?',
    answer: 'No, the price covers the design only. You get a print-ready PDF that you can take to a print shop near you.',
  },
  {
    question: 'Can I change dishes and prices later?',
    answer: 'Yes. You also get the source file, so your menu can be changed whenever your dishes or prices change.',
  },
  {
    question: 'How do I pay?',
    answer: `You pay the full price before we start. We send you the payment link by email. ${refundRule}`,
  },
];
