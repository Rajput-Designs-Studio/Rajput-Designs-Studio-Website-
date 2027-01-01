// The information for Google (JSON-LD). Everything here comes from the same files as the visible page.

import { homeFaqs } from '@/data/faqs.js';
import { highestPrice, lowestPrice, packages, pricesInWords } from '@/data/packages.js';
import { certifications } from '@/data/profile.js';
import { averageRating, reviews } from '@/data/reviews.js';
import { EMAIL, PHONE, SITE_NAME, SITE_URL, fullUrl, socialLinks } from '@/data/site.js';

const breadcrumbList = (pages) => ({
  '@type': 'BreadcrumbList',
  itemListElement: pages.map(([name, path], index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: fullUrl(path),
  })),
});

// "Home > Projects > ..." in the form Google reads. Each page is [name, path].
export const breadcrumbs = (...pages) => ({ '@context': 'https://schema.org', ...breadcrumbList([['Home', '/'], ...pages]) });

const id = (name) => `${SITE_URL}/#${name}`;
const linkTo = (name) => ({ '@id': id(name) });

const address = { '@type': 'PostalAddress', addressLocality: 'Jhelum / Islamabad', addressCountry: 'PK' };
const areaServed = ['Jhelum', 'Islamabad', 'Pakistan', 'Worldwide'];
const profiles = Object.entries(socialLinks).filter(([name]) => name !== 'WhatsApp').map(([, url]) => url);

// "December 4, 2025" becomes "2025-12-04". A year alone stays as it is.
const isoDate = (date) => (/^\d{4}$/.test(date) ? date : new Date(`${date} UTC`).toISOString().slice(0, 10));

const organization = {
  '@type': 'Organization',
  '@id': id('organization'),
  name: SITE_NAME,
  url: fullUrl('/'),
  logo: { '@type': 'ImageObject', url: fullUrl('/icons/icon-512.png'), width: 512, height: 512 },
  description: 'Professional freelance graphic design studio founded by Muhammad Ismail in Jhelum and Islamabad, Pakistan. Offering logo design, brand identity, social media graphics, flyers, banners and UI/UX design worldwide.',
  founder: linkTo('person'),
  address,
  areaServed,
  sameAs: profiles,
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: EMAIL, telephone: PHONE, availableLanguage: ['English', 'Urdu'] },
};

const localBusiness = {
  '@type': 'LocalBusiness',
  '@id': id('localbusiness'),
  name: SITE_NAME,
  image: fullUrl('/images/share.jpg'),
  url: fullUrl('/'),
  email: EMAIL,
  telephone: PHONE,
  description: `Professional freelance graphic design studio by Muhammad Ismail in Jhelum and Islamabad, Pakistan. ${pricesInWords}`,
  founder: linkTo('person'),
  address,
  areaServed,
  priceRange: `${lowestPrice} - ${highestPrice}`,
  aggregateRating: { '@type': 'AggregateRating', ratingValue: averageRating, reviewCount: String(reviews.length), bestRating: '5', worstRating: '1' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Graphic Design Services',
    itemListElement: packages.map((pkg) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: pkg.name, description: pkg.description },
      price: String(pkg.price),
      priceCurrency: 'USD',
      url: fullUrl('/pricing'),
    })),
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '22:00',
  },
  sameAs: profiles,
};

const designer = {
  '@type': 'Person',
  '@id': id('person'),
  name: 'Muhammad Ismail',
  alternateName: SITE_NAME,
  url: fullUrl('/'),
  jobTitle: 'Freelance Graphic Designer',
  worksFor: linkTo('organization'),
  address,
  knowsAbout: ['Logo Design', 'Brand Identity Design', 'Social Media Graphics', 'Restaurant Menu Design', 'Print Design', 'UI/UX Design', 'Adobe Illustrator', 'Adobe Photoshop', 'Figma', 'Adobe InDesign'],
  hasCredential: certifications.map(({ name, issuer, date }) => ({
    '@type': 'EducationalOccupationalCredential',
    name,
    credentialCategory: 'certificate',
    recognizedBy: { '@type': 'Organization', name: issuer.replace(/ \(.*\)$/, '') },
    dateCreated: isoDate(date),
  })),
  sameAs: profiles,
};

const questions = (faqs) =>
  faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  }));

// The questions and answers of one page
export const faqData = (faqs) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: questions(faqs) });

// One service with its price, for a page about a single package
export const serviceData = ({ name, description, path, images, pkg }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: fullUrl(path),
  image: images.map(fullUrl),
  provider: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  areaServed,
  offers: { '@type': 'Offer', price: String(pkg.price), priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
});

export const homeData = ({ title, description }) => ({
  '@context': 'https://schema.org',
  '@graph': [
    organization,
    { '@type': 'WebSite', '@id': id('website'), url: fullUrl('/'), name: SITE_NAME, publisher: linkTo('organization') },
    {
      '@type': 'WebPage',
      '@id': id('webpage'),
      url: fullUrl('/'),
      name: title,
      description,
      isPartOf: linkTo('website'),
      about: linkTo('organization'),
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h2', 'h3', '#about p', '#faq h3', '#faq p'] },
      breadcrumb: breadcrumbList([['Home', '/']]),
    },
    localBusiness,
    designer,
    ...reviews.map((review) => ({
      '@type': 'Review',
      itemReviewed: linkTo('localbusiness'),
      reviewRating: { '@type': 'Rating', ratingValue: String(review.rating), bestRating: '5' },
      name: review.title,
      reviewBody: review.text,
      author: { '@type': review.authorType, name: review.author },
      publisher: { '@type': 'Organization', name: 'Google' },
    })),
    {
      '@type': 'FAQPage',
      '@id': id('faq'),
      mainEntity: questions(homeFaqs),
    },
  ],
});
