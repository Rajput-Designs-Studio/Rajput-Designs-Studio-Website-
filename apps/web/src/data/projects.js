// Categories displayed at 1920x1080 (16:9) on the homepage and Projects page.
// Add or remove category names here — everything else keeps its normal crop.
export const WIDE_FORMAT_CATEGORIES = ['Billboard Designs', 'Business Card'];

// Pictures live in public/images/projects. To add one, copy it there and write its address under images,
// for example '/images/projects/my-poster.webp'. A project without pictures shows "Pictures coming soon".
// share (optional) is the picture people see when the project is posted on social media: a JPEG or PNG.
// offer (optional) is the page behind the button below the pictures. Without it, the button leads to the prices.
export const projects = [
    {
    id: 1,
    number: '01',
    name: "Social Media Post Set",
    category: 'Social Media Posts',
    description: "High-converting social media post designs engineered with strategic visual hierarchy, engaging graphic layouts, and brand-consistent aesthetics to maximize audience engagement across platforms.",
    share: '/images/share/project-1.jpg',
    images: [
      '/images/projects/danis-fast-food-burger-combo.webp',
      '/images/projects/danis-fast-food-two-small-pizza.webp',
      '/images/projects/danis-fast-food-family-deal.webp',
      '/images/projects/danis-fast-food-two-large-pizza.webp',
      '/images/projects/social-media-posts-1.webp',
      '/images/projects/social-media-posts-2.webp',
    ],
    role: 'Graphic Designer',
    year: '2026',
    client: "Dani's Fast Food and Lavish"
  },
  {
    id: 2,
    number: '02',
    name: "Web UI Overhaul",
    category: 'Web Design',
    description: "Modern portfolio website redesign featuring clean navigation, responsive layout, and engaging visual hierarchy. Designed to showcase creative work with smooth animations, glassmorphism effects, and intuitive user experience across all devices.",
    share: '/images/share/project-2.jpg',
    images: [
      '/images/projects/portfolio-website-design.webp',
    ],
    role: 'UI/UX Designer',
    year: '2025',
    client: 'Portfolio Project'
  },
  {
    id: 3,
    number: '03',
    name: "Paper's Game App UI/UX Design",
    category: 'UI/UX App Design',
    description: "UI/UX design for a mobile game app. It covers the welcome screen, the sign-up form and the login. Bright colours, gems, gold and silver bars, and big game-style buttons make the first steps easy.",
    share: '/images/share/project-3.jpg',
    images: [
      '/images/projects/papers-game-overview.webp',
      '/images/projects/papers-game-welcome.webp',
      '/images/projects/papers-game-sign-up.webp',
      '/images/projects/papers-game-login.webp',
    ],
    role: 'UI/UX Designer',
    year: '2024',
    client: 'Game Development Project'
  },
  {
    id: 4,
    number: '04',
    name: "Restaurant Menu Design",
    category: 'Menu Designs',
    description: "A comprehensive restaurant menu design built with strategic visual hierarchy, custom typography, and print-ready CMYK formatting to elevate brand identity and drive sales.",
    share: '/images/share/project-4.jpg',
    images: [
      '/images/projects/danis-fast-food-menu-1.webp',
      '/images/projects/danis-fast-food-menu-2.webp',
      '/images/projects/multi-page-menu-1.webp',
      '/images/projects/multi-page-menu-2.webp',
    ],
    role: 'Graphic Designer',
    year: '2026',
    client: "Dani's Fast Food & Nawabi Foods",
    offer: { to: '/restaurant-menu-design', label: 'Menu Design and Price' }
  },
  {
    id: 5,
    number: '05',
    name: "Billboard Ad Design",
    category: 'Billboard Designs',
    description: "Overview Saddar Engineering Works is a mechanical engineering workshop based in Jhelum, Pakistan. Operating since 1993, they offer lathe machine work, gearbox repair, and custom mechanical parts manufacturing. The brief was to design an outdoor billboard that communicates their experience, services, and contact information clearly and professionally. Design Approach The core challenge with billboard design is distance. You have roughly 3 to 5 seconds to communicate. That means hierarchy matters more than aesthetics, and legibility beats everything else. We chose a navy and white palette because it reads clean in outdoor daylight and communicates an industrial, trustworthy brand. The oversized bold typography ensures the headline lands first, followed by service tags and contact details in a natural reading order. The gear imagery on the right side grounds the design in the industry without overcomplicating the layout. Deliverables Print-ready billboard artwork for outdoor installation. Displayed at 1920x1080.",
    share: '/images/share/project-5.jpg',
    images: [
      '/images/projects/billboard-mockup.webp',
      '/images/projects/saddar-engineering-works-billboard.webp',
    ],
    role: 'Graphic Designer',
    year: '2026',
    client: "Saddar Engineering Works & Dani Fast Food"
  },
  {
    id: 6,
    number: '06',
    name: "Business Card Design",
    category: 'Business Card',
    description: "A minimalist, high-impact business card design crafted with precise typography, custom layout structure, and print-ready vector assets to leave a lasting professional impression.",
    share: '/images/share/project-6.jpg',
    images: [
      '/images/projects/saddar-engineering-works-business-card-1.webp',
      '/images/projects/saddar-engineering-works-business-card-2.webp',
      '/images/projects/saddar-engineering-works-business-card-3.webp',
    ],
    role: 'Graphic Designer',
    year: '2026',
    client: "Saddar Engineering Works"
  },
  {
    id: 7,
    number: '07',
    name: "Packaging Design",
    category: 'Packaging Designs',
    description: "A commissioned packaging design project for Pakola Ice Cream Soda Flavoured Milk (235ml), developed as a full Tetra Brik Aseptic layout. The concept draws on Pakistan's national identity — incorporating the Minar-e-Pakistan, Pakistan's geographic outline, and the national green and white color palette to create a bold, patriotic visual that stays true to Pakola's brand heritage. Deliverables included the complete die-cut flat layout with all panel faces, a photorealistic 3D carton mockup, multilingual label content (English, French, Arabic), nutritional information table, Halal and Pakistan Standards compliance badges, and barcode integration. Tools: Adobe Illustrator, Adobe Photoshop Output: Print-ready AI + PDF, PNG mockup",
    share: '/images/share/project-7.jpg',
    images: [
      '/images/projects/pakola-packaging-1.webp',
      '/images/projects/pakola-packaging-2.webp',
    ],
    role: 'Graphic Designer',
    year: '2026',
    client: "Pakola"
  },
  {
    id: 8,
    number: '08',
    name: "Company Profile Design",
    category: 'Company Profile Design',
    description: "About Saddar Engineering Works Founded in 1993, Saddar Engineering Works has built over 30 years of trusted experience in mechanical and industrial engineering. We specialize in maintaining, repairing, and improving heavy machinery and hydraulic systems across multiple industries — proudly serving more than 5,000 clients across Pakistan with reliable, precision-driven service. Trusted by national and international brands including Toyota, Honda, and the Pakistan Army, our expertise spans automotive manufacturing, industrial plants, defense, tobacco machinery, and printing & packaging sectors. From precision turning and milling to hydraulic system diagnosis, gearbox overhauls, and custom metal fabrication — every job we take on is built on precision, integrity, and reliability.",
    share: '/images/share/project-8.jpg',
    images: [
      '/images/projects/company-profile-1.webp',
      '/images/projects/company-profile-2.webp',
      '/images/projects/company-profile-3.webp',
      '/images/projects/company-profile-4.webp',
      '/images/projects/company-profile-5.webp',
      '/images/projects/company-profile-6.webp',
      '/images/projects/company-profile-7.webp',
      '/images/projects/company-profile-8.webp',
      '/images/projects/company-profile-9.webp',
      '/images/projects/company-profile-10.webp',
      '/images/projects/company-profile-11.webp',
      '/images/projects/company-profile-12.webp',
      '/images/projects/company-profile-13.webp',
      '/images/projects/company-profile-14.webp',
      '/images/projects/company-profile-15.webp',
      '/images/projects/company-profile-16.webp',
      '/images/projects/company-profile-17.webp',
      '/images/projects/company-profile-18.webp',
      '/images/projects/company-profile-19.webp',
      '/images/projects/company-profile-20.webp',
      '/images/projects/company-profile-21.webp',
      '/images/projects/company-profile-22.webp',
      '/images/projects/company-profile-23.webp',
      '/images/projects/company-profile-24.webp',
      '/images/projects/company-profile-25.webp',
      '/images/projects/company-profile-26.webp',
    ],
    role: 'Graphic Designer',
    year: '2026',
    client: "Saddar Engineering Works"
  },
];