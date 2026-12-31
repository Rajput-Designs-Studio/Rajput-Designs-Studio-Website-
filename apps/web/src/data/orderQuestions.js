// The "Project Details" questions on the order form, per package.
//   type      'textarea' for a long answer, 'select' for a list (with options); otherwise one line of text
//   required  the form can only be sent when the question is answered

export const orderQuestions = {
  'promotion-poster': [
    { name: 'purpose', label: 'Event / Purpose', required: true, placeholder: 'e.g. Eid Sale, Grand Opening, Product Launch' },
    { name: 'text_content', label: 'Text to include on poster', type: 'textarea', required: true, placeholder: 'Business name, tagline, date, discount % etc.' },
    { name: 'colors', label: 'Preferred Colors', placeholder: 'e.g. Red & Gold, or "match my logo"' },
    { name: 'references', label: 'Reference Links (optional)', placeholder: 'Any poster you like — Google Drive, Pinterest etc.' },
  ],
  'banner-design': [
    { name: 'purpose', label: 'Banner Purpose', required: true, placeholder: 'e.g. Facebook cover, Google ad, website hero' },
    { name: 'text_content', label: 'Text to include', type: 'textarea', required: true, placeholder: 'Headline, subtext, CTA, offers etc.' },
    { name: 'colors', label: 'Preferred Colors', placeholder: 'e.g. Blue & White, or "match my brand"' },
    { name: 'references', label: 'Reference Links (optional)', placeholder: 'Any banner style you like' },
  ],
  'logo-design': [
    { name: 'industry', label: 'Your Industry / Niche', required: true, placeholder: 'e.g. Restaurant, Tech Startup, Fashion' },
    { name: 'tagline', label: 'Tagline / Slogan (optional)', placeholder: 'Leave blank if none' },
    { name: 'style', label: 'Logo Style', type: 'select', required: true, options: ['Modern & Minimal', 'Classic & Traditional', 'Playful & Fun', 'Luxury & Premium', 'Bold & Strong'] },
    { name: 'colors_use', label: 'Colors to Use', placeholder: 'e.g. Blue, Gold — or "your choice"' },
    { name: 'colors_avoid', label: 'Colors to Avoid', placeholder: 'e.g. Pink, Red' },
    { name: 'references', label: 'Reference / Competitor Links (optional)', placeholder: 'Logos you like or want to avoid' },
  ],
  'menu-design': [
    { name: 'restaurant_name', label: 'Restaurant / Cafe Name', required: true, placeholder: 'e.g. Al-Noor Restaurant' },
    { name: 'type', label: 'Type of Establishment', type: 'select', required: true, options: ['Restaurant', 'Cafe', 'Fast Food', 'Fine Dining', 'Bakery', 'Pizza Shop', 'Other'] },
    { name: 'items_count', label: 'Approx. Number of Menu Items', placeholder: 'e.g. 30 items across 4 sections' },
    { name: 'languages', label: 'Language(s)', placeholder: 'e.g. English, or English + Urdu' },
    { name: 'special_sections', label: 'Special Sections (optional)', placeholder: 'e.g. Deals, Seasonal, Kids Menu' },
    { name: 'colors', label: 'Preferred Colors / Style', placeholder: 'e.g. Dark & Elegant, or Bright & Fun' },
  ],
  'website-design': [
    { name: 'purpose', label: 'Website Purpose', required: true, placeholder: 'e.g. Portfolio, E-commerce, Business landing page' },
    { name: 'pages', label: 'Pages Needed', required: true, placeholder: 'e.g. Home, About, Services, Contact' },
    { name: 'features', label: 'Key Features / Sections', type: 'textarea', placeholder: 'e.g. Contact form, Gallery, Pricing table, Testimonials' },
    { name: 'style', label: 'Design Style Preference', type: 'select', options: ['Modern & Minimal', 'Bold & Creative', 'Corporate & Professional', 'Dark Theme', 'Light & Clean'] },
    { name: 'references', label: 'Reference Website Links (optional)', placeholder: 'Sites you like the look of' },
  ],
  bundle: [
    { name: 'business_desc', label: 'Business Description', type: 'textarea', required: true, placeholder: 'What does your business do? Who is your audience?' },
    { name: 'content_needed', label: 'What content / text to include', type: 'textarea', placeholder: 'Taglines, offers, social handles, website etc.' },
    { name: 'colors', label: 'Brand Colors / Style', placeholder: 'e.g. Blue & White, Minimalist' },
    { name: 'references', label: 'Reference Links (optional)', placeholder: 'Designs or brands you like' },
  ],
  'full-branding': [
    { name: 'industry', label: 'Industry / Niche', required: true, placeholder: 'e.g. Fashion, Food, Real Estate' },
    { name: 'audience', label: 'Target Audience', required: true, placeholder: 'e.g. Young professionals aged 25–35' },
    { name: 'personality', label: 'Brand Personality', type: 'select', required: true, options: ['Professional & Corporate', 'Creative & Artistic', 'Luxury & Premium', 'Playful & Friendly', 'Bold & Energetic', 'Minimal & Clean'] },
    { name: 'colors', label: 'Colors to Use / Avoid', placeholder: 'e.g. Use Gold & Navy, avoid Red' },
    { name: 'existing_assets', label: 'Existing Assets (if any)', placeholder: 'e.g. "I have a logo" or "Starting from scratch"' },
    { name: 'references', label: 'Reference / Competitor Brands', placeholder: 'Brands whose style you like or want to avoid' },
  ],
};
