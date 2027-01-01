// Every price, delivery time, revision count and payment link on the website comes from this file.
// Change it here and the pricing page, order pages, homepage questions, Google data and llms.txt all follow.
//
//   price      number, in US dollars
//   revisions  a number, 'Unlimited', or null when the package does not promise a number
//   features   what is included, without the revisions and delivery time (those are added automatically)
//   images     sample work: files from public/images, or full https:// addresses
//   rupees     about the same price in Pakistani rupees. Only shown on the page about menu design.
//   page       a page of its own about this package
//   upworkLink where the package can be ordered on Upwork, only if its "Standard" offer has the same price there.
//              Without it, the customer gets a payment link by email: such a link can be paid only once, so it is
//              made for every single order and never stored here.

export const packages = [
  {
    slug: 'promotion-poster',
    name: 'Promotion Poster',
    icon: '📣',
    price: 20,
    delivery: '48 hours',
    revisions: 3,
    description: 'Eye-catching social media & print posters',
    note: '2 Posters Included',
    images: [
      '/images/projects/danis-fast-food-burger-combo.webp',
      '/images/projects/danis-fast-food-family-deal.webp',
    ],
    features: ['2 Poster Designs', 'Social & Print Sizes Included', 'Source File (PSD/AI)'],
    upworkLink: 'https://www.upwork.com/services/product/design-eye-catching-promotion-poster-design-social-print-2086457474462108149?ref=project_share',
    tagline: 'Eye-catching posters that stop the scroll.',
    about: 'Vibrant, high-impact poster designs for social media and print — built to grab attention and communicate your message instantly.',
    steps: [
      { title: 'Share Your Brief', desc: 'Tell us the offer, event, or message to promote.' },
      { title: 'Posters Ready', desc: 'High-resolution files, ready for print and social media.' },
    ],
  },
  {
    slug: 'banner-design',
    name: 'Banner Design Package',
    icon: '🖼️',
    price: 20,
    delivery: '2–3 days',
    revisions: 3,
    description: 'Web banners, social covers & digital ads',
    note: '2 Sizes Included',
    images: ['/images/projects/saddar-engineering-works-billboard.webp'],
    features: ['2 Banner Sizes', '2 Design Concepts', 'PNG + Source Files'],
    // Not on Upwork for now, the prices there are different: https://www.upwork.com/services/product/design-a-print-ready-billboard-or-large-format-design-for-your-business-2078781498614947974?ref=project_share
    tagline: 'Web banners, social covers & digital ads — pixel-perfect.',
    about: 'Professional digital banners sized for your platform — websites, social media covers, and paid advertising formats.',
    steps: [
      { title: 'Share Requirements', desc: 'Tell us which platforms and what message to feature.' },
      { title: 'Banners Delivered', desc: 'Both sizes exported in PNG, with editable source files.' },
    ],
  },
  {
    slug: 'logo-design',
    name: 'Logo Design Package',
    icon: '✏️',
    price: 20,
    delivery: '3–5 days',
    revisions: 5,
    description: 'Professional logo that defines your brand',
    images: ['/images/projects/saddar-engineering-works-logo.webp'],
    features: ['3 Logo Concepts', 'All Formats (PNG, SVG, PDF, AI)', 'Transparent Background', 'Color + B&W Versions'],
    tagline: 'A professional logo that defines your brand identity.',
    about: 'Three distinct logo concepts crafted specifically for your brand, delivered in every format you need — print, web, and social media.',
    steps: [
      { title: 'Brand Brief', desc: 'Share your industry, style preferences, and examples you love.' },
      { title: 'Logo Delivered', desc: 'Pick one of 3 concepts, refine it, and receive all files.' },
    ],
  },
  {
    slug: 'menu-design',
    name: 'Menu Design Package',
    icon: '🍽️',
    price: 29,
    rupees: 8000, // one dollar was 276 rupees on 1 January 2027
    delivery: '3–5 days',
    revisions: 3,
    description: 'Restaurant & cafe menus in Urdu or English',
    page: { to: '/restaurant-menu-design', label: 'See menus in Urdu and English' },
    images: [
      '/images/projects/danis-fast-food-menu-1.webp',
      '/images/projects/danis-fast-food-menu-2.webp',
    ],
    features: ['Up to 2 Pages / Sides', '2 Design Concepts', 'Print-Ready PDF + Source File'],
    // Not on Upwork for now, the prices there are different: https://www.upwork.com/services/product/design-a-restaurant-menu-design-ready-for-print-dain-s-fast-food-2079503514807451221?ref=project_share
    tagline: 'Professional restaurant & café menus that sell.',
    about: 'Eye-catching, print-ready menus designed for restaurants, cafés, and food businesses. Delivered in PDF and editable source format.',
    steps: [
      { title: 'Send Your Menu', desc: 'Share your menu items, brand colors, and any references.' },
      { title: 'Print-Ready Delivery', desc: 'Receive a print-ready PDF and editable source files.' },
    ],
  },
  {
    slug: 'website-design',
    name: 'Website Design Package',
    icon: '💻',
    price: 60,
    delivery: '7–10 days',
    revisions: 5,
    description: 'Modern, mobile-ready website UI design',
    images: ['/images/projects/portfolio-website-design.webp'],
    features: ['Up to 5 Pages', '2 Design Concepts', 'Mobile + Desktop Layouts', 'Figma / PSD Source Files'],
    tagline: 'Modern, mobile-ready website UI — built in Figma.',
    about: 'A clean, conversion-focused website design for up to 5 pages. Delivered as Figma and PSD source files, ready for development.',
    steps: [
      { title: 'Site Brief', desc: 'Share your brand, goals, pages needed, and any references.' },
      { title: 'Design Delivered', desc: 'Figma + PSD files for all pages — desktop and mobile.' },
    ],
  },
  {
    slug: 'bundle',
    name: 'Bundle Package',
    icon: '📦',
    price: 60,
    delivery: '7–10 days',
    revisions: 'Unlimited',
    description: 'Posters + Banners + Social Media Kit',
    images: [
      '/images/projects/billboard-mockup.webp',
      '/images/projects/danis-fast-food-two-small-pizza.webp',
      '/images/projects/danis-fast-food-two-large-pizza.webp',
    ],
    features: ['5 Promotion Posters', '5 Banner Designs', 'Social Media Profile Kit', 'All Source Files', 'Priority Support'],
    badge: 'Save 40%',
    upworkLink: 'https://www.upwork.com/services/product/design-a-complete-marketing-design-bundle-that-covers-all-your-promotional-needs-2086466655217480365?ref=project_share',
    tagline: 'Posters + Banners + Social Media Kit — one price for everything.',
    about: 'The complete marketing design bundle — five posters, five banners, and a full social media profile kit, for less than ordering them one by one.',
    steps: [
      { title: 'Campaign Brief', desc: 'Share your brand, promotions, and campaign goals.' },
      { title: 'Full Kit Delivered', desc: 'All posters, banners, and social kit files — complete and ready.' },
    ],
  },
  {
    slug: 'full-branding',
    name: 'Full Branding Package',
    icon: '🎨',
    price: 100,
    delivery: '7–10 days',
    revisions: 5,
    description: 'Complete brand identity from scratch',
    images: [
      '/images/projects/saddar-engineering-works-business-card-2.webp',
      '/images/projects/saddar-engineering-works-business-card-3.webp',
    ],
    features: ['Logo Design (3 Concepts)', 'Business Card Design', 'Letterhead & Envelope', 'Social Media Profile Kit', 'Brand Style Guide (Colors, Fonts)', 'All Source Files (AI/PSD)'],
    badge: 'Best Value',
    highlight: true,
    upworkLink: 'https://www.upwork.com/services/product/design-complete-brand-identity-for-your-business-2086473209180321288?ref=project_share',
    tagline: 'Complete brand identity built from scratch.',
    about: 'Everything your brand needs to look cohesive across every touchpoint — logo, stationery, social media kit, and a full brand style guide.',
    steps: [
      { title: 'Brand Discovery', desc: 'A detailed questionnaire captures your brand personality.' },
      { title: 'Full Brand Delivery', desc: 'Logo, stationery, social kit, and guidelines — all delivered.' },
    ],
  },
];

// Shown on the pricing page and next to the order button
export const refundRule = 'If you cancel before the project is finished, we refund 50%.';

// Upwork opens with its cheapest offer, so customers need to know which one they ordered
export const upworkHint = (pkg) => `Choose “Standard” for $${pkg.price} on Upwork.`;

export const getPackage = (slug) => packages.find((pkg) => pkg.slug === slug);
export const priceOf = (slug) => `$${getPackage(slug).price}`;
export const rupeesOf = (slug) => `Rs ${getPackage(slug).rupees.toLocaleString('en')}`;
export const shortName = (pkg) => pkg.name.replace(/ Package$/, '');
export const revisionsText = (pkg) => (pkg.revisions ? `${pkg.revisions} revisions` : '');

// The full "what's included" list shown on the pricing and checkout pages.
export const includedIn = (pkg) => [
  ...pkg.features,
  ...(pkg.revisions ? [`${pkg.revisions} Revisions`] : []),
  `Delivered in ${pkg.delivery}`,
];

const prices = packages.map((pkg) => pkg.price);
export const lowestPrice = `$${Math.min(...prices)}`;
export const highestPrice = `$${Math.max(...prices)}`;

const joinNames = (names) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0]);

// Groups the packages by one of their details, for example "Logo Design and Menu Design: 3–5 days".
const groupBy = (list, detail) => {
  const groups = new Map();
  for (const pkg of list) groups.set(detail(pkg), [...(groups.get(detail(pkg)) || []), shortName(pkg)]);
  return [...groups].map(([value, names]) => `${joinNames(names)}: ${value}`).join('. ') + '.';
};

export const pricesInWords = groupBy(packages, (pkg) => `$${pkg.price}`);
export const deliveryInWords = groupBy(packages, (pkg) => pkg.delivery);
export const revisionsInWords = groupBy(packages.filter((pkg) => pkg.revisions), (pkg) => String(pkg.revisions).toLowerCase());
